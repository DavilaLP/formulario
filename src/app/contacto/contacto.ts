import { AfterViewInit, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import moment from 'moment';
@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contacto.html',
  styleUrls: ['./contacto.css']
})
export class ContactoComponent implements OnInit, AfterViewInit {
  contactoForm: FormGroup;
  fechaActual: string = '';

  ubigeo: Record<string, Record<string, string[]>> = {
    'Lima': {
      'Lima': ['Miraflores', 'San Isidro', 'Barranco'],
      'Callao': ['La Punta', 'Bellavista']
    },
    'Cusco': {
      'Cusco': ['Cusco', 'San Sebastián'],
      'Urubamba': ['Urubamba', 'Ollantaytambo']
    }
  };
  departamentos: string[] = [];
  provincias: string[] = [];
  distritos: string[] = [];

  private map: any = null;
  private marker: any = null;

  constructor(private fb: FormBuilder) {
    this.contactoForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^\d{9}$/)]],
      department: ['', Validators.required],
      province: ['', Validators.required],
      district: ['', Validators.required],
      message: ['', Validators.required]
    });

    this.departamentos = Object.keys(this.ubigeo);
  }

  ngOnInit(): void {
    this.fechaActual = moment().format('LLLL'); 
  }

  ngAfterViewInit(): void {
    if (typeof window !== 'undefined') {
      import('leaflet').then(L => {
        try {
          this.map = L.map('contact-map', { zoomControl: true }).setView([-9.189967, -75.015152], 5);
          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 18,
            attribution: '&copy; OpenStreetMap contributors'
          }).addTo(this.map);
        } catch (e) {}
      }).catch(() => {});
    }
  }

  onDepartmentChange() {
    const dept = this.contactoForm.get('department')!.value;
    this.provincias = dept ? Object.keys(this.ubigeo[dept] || {}) : [];
    this.distritos = [];
    this.contactoForm.patchValue({ province: '', district: '' });
    this.clearMarker();
  }

  onProvinceChange() {
    const dept = this.contactoForm.get('department')!.value;
    const prov = this.contactoForm.get('province')!.value;
    this.distritos = (dept && prov) ? (this.ubigeo[dept][prov] || []) : [];
    this.contactoForm.patchValue({ district: '' });
    this.clearMarker();
  }

  onDistrictChange() {
    const district = this.contactoForm.get('district')!.value;
    const coordsMap: Record<string, [number, number]> = {
      'Miraflores': [-12.1219, -77.0296],
      'San Isidro': [-12.0889, -77.0348],
      'Barranco': [-12.1400, -77.0210],
      'La Punta': [-12.0511, -77.1399],
      'Bellavista': [-12.0590, -77.1150],
      'Cusco': [-13.5319, -71.9675],
      'San Sebastián': [-13.5150, -71.9780],
      'Urubamba': [-13.2712, -72.1118],
      'Ollantaytambo': [-13.2582, -72.2642]
    };

    const coords = coordsMap[district];
    if (coords && this.map) {
      import('leaflet').then(L => {
        if (this.marker) this.map.removeLayer(this.marker);
        this.marker = L.marker(coords).addTo(this.map);
        this.map.setView(coords, 13);
      }).catch(() => {});
    } else {
      this.clearMarker();
    }
  }

  clearMarker() {
    if (this.map && this.marker) {
      try { this.map.removeLayer(this.marker); } catch (e) {}
      this.marker = null;
    }
  }

  onSubmit() {
    if (this.contactoForm.valid) {
      console.log('Contacto form value:', this.contactoForm.value);
      alert('Formulario enviado con éxito');
      this.contactoForm.reset();
      this.provincias = [];
      this.distritos = [];
      this.clearMarker();
    } else {
      this.contactoForm.markAllAsTouched();
    }
  }
}
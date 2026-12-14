import { Component, Output, EventEmitter, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Gasto } from '../../services/gasto.service';

@Component({
  selector: 'app-gasto-formulario',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './gasto-formulario.component.html',
  styleUrls: ['./gasto-formulario.component.css']
})
export class GastoFormularioComponent implements OnInit {
  @Output() gastoGuardado = new EventEmitter<Gasto>();
  @Input() gastoEdicion: Gasto | null = null;

  formulario!: FormGroup;
  categorias = ['ALIMENTACION', 'TRANSPORTE', 'ENTRETENIMIENTO', 'OTRO'];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.inicializarFormulario();
  }

  ngOnChanges(): void {
    if (this.gastoEdicion) {
      this.formulario.patchValue(this.gastoEdicion);
    } else {
      this.formulario.reset();
    }
  }

  inicializarFormulario(): void {
    this.formulario = this.fb.group({
      descripcion: ['', [Validators.required, Validators.minLength(3)]],
      cantidad: ['', [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/), Validators.min(0.01)]],
      categoria: ['ALIMENTACION', Validators.required],
      fecha: [new Date().toISOString().split('T')[0], Validators.required]
    });
  }

  guardar(): void {
    if (this.formulario.valid) {
      const gasto: Gasto = {
        ...this.gastoEdicion,
        ...this.formulario.value
      };
      this.gastoGuardado.emit(gasto);
      this.formulario.reset();
      this.inicializarFormulario();
    }
  }

  get descripcion() {
    return this.formulario.get('descripcion');
  }

  get cantidad() {
    return this.formulario.get('cantidad');
  }

  get fecha() {
    return this.formulario.get('fecha');
  }
}

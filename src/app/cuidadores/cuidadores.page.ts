import { Component } from '@angular/core';

import { CuidadorService, Cuidador } from '../services/cuidador';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-cuidador',
  templateUrl: './cuidadores.page.html',
  styleUrls: ['./cuidadores.page.scss'],
  standalone: false,
})
export class CuidadorPage {

  cuidadores: Cuidador[] = [];

  constructor(
    private cuidadorService: CuidadorService,
    private router: Router,
    private alertController: AlertController
  ) {}

  goHome() {
    this.router.navigateByUrl('/home');
  }


  ngOnInit() {
    this.cuidadorService.getCuidadores().subscribe(res => {
      this.cuidadores = res;
    });
  }

  addCuidador() {
    this.router.navigateByUrl('/cuidador-detail');
  }

  editCuidador(cuidador: Cuidador) {
    this.router.navigateByUrl(`/cuidador-detail/${cuidador.id}`);
  }

  async deleteCuidador(id: string) {
    const alert = await this.alertController.create({
      header: 'Confirmar exclusão',
      message: 'Tem certeza que deseja excluir este cuidador?',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
          cssClass: 'secondary'
        },
        {
          text: 'Excluir',
          handler: () => {
            this.cuidadorService.deleteCuidador(id);
          },
        },
      ],
    });
    await alert.present();
  }

}

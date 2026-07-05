import { NativeScriptCommonModule, NativeScriptRouterModule } from '@nativescript/angular';
import { ChangeDetectionStrategy, Component, NO_ERRORS_SCHEMA } from '@angular/core';
@Component({
  selector: 'ns-auth',
  templateUrl: './auth.html',
  imports: [NativeScriptCommonModule, NativeScriptRouterModule],
  schemas: [NO_ERRORS_SCHEMA],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Auth {
    haveAccount = true;
}
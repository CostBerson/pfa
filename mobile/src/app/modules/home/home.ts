import { ChangeDetectionStrategy, Component } from "@angular/core";
import { NativeScriptCommonModule, NativeScriptRouterModule } from "@nativescript/angular";

@Component({
    selector: 'home',
    templateUrl: './home.html',
    styleUrl: './home.scss',
    imports:[NativeScriptCommonModule, NativeScriptRouterModule],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class Home{

}
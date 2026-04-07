import {Module} from "asab_webui_components";
import {TableScreen} from './TableScreen.jsx';
import {UserDetails} from "./UserDetails.jsx";
import {CustomScreen} from "./CustomScreen";

export default class TableApplicationModule extends Module {
    constructor(app, name) {
        super(app, "TableApplicationModule");

        app.Router.addRoute({
            path: "/",
            end: true,
            name: 'Table',
            component: TableScreen,
        });
        app.Router.addRoute({
            path: "/details/:id",
            name: "Details",
            end:false,
            component: UserDetails,
        })
        app.Router.addRoute({
            path: "/customScreen",
            name: "Git",
            end:false,
            component: CustomScreen,
        })

        app.Navigation.addItem({
            name: "Table",
            icon: 'bi bi-table',
            url: "/",
        });
        app.Navigation.addItem({
            name: "Custom Screen",
            icon: 'bi bi-table',
            url: "/customScreen",
        });
    }
}

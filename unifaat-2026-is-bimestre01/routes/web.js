import { Router } from 'express';

import JsonHelloController from '../app/Http/Controllers/JsonHelloController.js';
import WebhookController from '../app/Http/Controllers/WebhookController.js';

export default (function () {

    const router = Router();

    router.post('/webhook/payment', WebhookController);

    router.get('/', JsonHelloController);




    return router;

})();

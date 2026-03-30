

export default async function WebhookController(request, response) {

    const HTTP_STATUS = CONSTANTS.HTTP;

    const { event } = request.body;

    console.log(`Evento recebido: ${event}`);

    return response.status(HTTP_STATUS.SUCCESS).json({
        "message": "Received webhook request successfully!"
    });
};

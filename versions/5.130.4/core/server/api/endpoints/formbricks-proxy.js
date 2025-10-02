const request = require('@tryghost/request');
const config = require('../../../shared/config');
const errors = require('@tryghost/errors');
const logging = require('@tryghost/logging');

module.exports = {
    // Test endpoint
    hello: {
        permissions: false,
        query() {
            return {
                message: 'Hello from Formbricks proxy!',
                timestamp: new Date().toISOString(),
                status: 'operational'
            };
        }
    },

    // Get survey responses
    responses: {
        permissions: false,
        options: [
            'surveyId'
        ],
        async query(frame) {
            const surveyId = frame.options.surveyId;

            logging.info(`Formbricks proxy: Getting responses for survey ${surveyId}`);

            if (!surveyId) {
                throw new errors.ValidationError({
                    message: 'Survey ID is required'
                });
            }

            const apiKey = config.get('formbricks:apiKey');
            const baseUrl = config.get('formbricks:baseUrl') || 'https://app.formbricks.com';

            logging.info(`Formbricks proxy: Using baseUrl ${baseUrl}`);

            if (!apiKey) {
                throw new errors.ConfigurationError({
                    message: 'Formbricks API key not configured'
                });
            }

            const url = `${baseUrl}/api/v1/management/responses?surveyId=${surveyId}`;
            logging.info(`Formbricks proxy: Making request to ${url}`);

            try {
                const response = await request(url, {
                    method: 'GET',
                    headers: {
                        'x-api-key': apiKey,
                        'Content-Type': 'application/json'
                    },
                    responseType: 'json',
                    body: undefined
                });

                logging.info(`Formbricks proxy: Successfully received response`);
                
                return response.body || response;
            } catch (error) {
                logging.error('Formbricks proxy error:', error);
                
                // Log more details about the error
                if (error.statusCode) {
                    logging.error(`Status code: ${error.statusCode}`);
                }
                if (error.body) {
                    logging.error(`Response body: ${JSON.stringify(error.body)}`);
                }
                if (error.response && error.response.body) {
                    logging.error(`Error response body: ${JSON.stringify(error.response.body)}`);
                }
                
                throw new errors.InternalServerError({
                    message: `Formbricks API error: ${error.message || 'Unknown error'}`,
                    statusCode: error.statusCode || 500,
                    context: error.body || error.message
                });
            }
        }
    },

    // Get single survey details
    survey: {
        permissions: false,
        options: [
            'surveyId'
        ],
        async query(frame) {
            const surveyId = frame.options.surveyId;

            logging.info(`Formbricks proxy: Getting survey details for ${surveyId}`);

            if (!surveyId) {
                throw new errors.ValidationError({
                    message: 'Survey ID is required'
                });
            }

            const apiKey = config.get('formbricks:apiKey');
            const baseUrl = config.get('formbricks:baseUrl') || 'https://app.formbricks.com';
            const environmentId = config.get('formbricks:environmentId');

            if (!apiKey || !environmentId) {
                throw new errors.ConfigurationError({
                    message: 'Formbricks configuration incomplete'
                });
            }

            const url = `${baseUrl}/api/v1/management/surveys/${surveyId}`;
            logging.info(`Formbricks proxy: Making request to ${url}`);

            try {
                const response = await request(url, {
                    method: 'GET',
                    headers: {
                        'x-api-key': apiKey,
                        'Content-Type': 'application/json'
                    },
                    responseType: 'json',
                    body: undefined
                });

                logging.info(`Formbricks proxy: Successfully received survey details`);
                
                return response.body || response;
            } catch (error) {
                logging.error('Formbricks proxy error:', error);
                
                if (error.response && error.response.body) {
                    logging.error(`Error response body: ${JSON.stringify(error.response.body)}`);
                }
                
                throw new errors.InternalServerError({
                    message: `Formbricks API error: ${error.message || 'Unknown error'}`,
                    statusCode: error.statusCode || 500,
                    context: error.body || error.message
                });
            }
        }
    }
};

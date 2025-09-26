const request = require('@tryghost/request');
const config = require('../../../shared/config');
const errors = require('@tryghost/errors');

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

            if (!surveyId) {
                throw new errors.ValidationError({
                    message: 'Survey ID is required'
                });
            }

            const apiKey = config.get('formbricks:apiKey');
            const baseUrl = config.get('formbricks:baseUrl') || 'https://app.formbricks.com';

            if (!apiKey) {
                throw new errors.ConfigurationError({
                    message: 'Formbricks API key not configured'
                });
            }

            try {
                const response = await request(
                    `${baseUrl}/api/v1/management/responses?surveyId=${surveyId}`,
                    {
                        headers: {
                            'x-api-key': apiKey
                        },
                        responseType: 'json'
                    }
                );

                return response;
            } catch (error) {
                if (error.response) {
                    throw new errors.InternalServerError({
                        message: `Formbricks API error: ${error.response.statusText}`,
                        statusCode: error.response.status
                    });
                } else {
                    throw new errors.InternalServerError({
                        message: 'Failed to connect to Formbricks API'
                    });
                }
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

            try {
                const response = await request(
                    `${baseUrl}/api/v1/management/surveys/${surveyId}`,
                    {
                        headers: {
                            'x-api-key': apiKey
                        },
                        responseType: 'json'
                    }
                );

                return response;
            } catch (error) {
                if (error.response) {
                    throw new errors.InternalServerError({
                        message: `Formbricks API error: ${error.response.statusText}`,
                        statusCode: error.response.status
                    });
                } else {
                    throw new errors.InternalServerError({
                        message: 'Failed to connect to Formbricks API'
                    });
                }
            }
        }
    }
};
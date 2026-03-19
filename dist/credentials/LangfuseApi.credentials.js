"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LangfuseApi = void 0;
class LangfuseApi {
    constructor() {
        this.name = 'langfuseApi';
        this.displayName = 'Langfuse API';
        this.documentationUrl = 'https://langfuse.com/docs/api#authentication';
        this.properties = [
            {
                displayName: 'Langfuse Host URL',
                name: 'host',
                type: 'string',
                default: 'https://cloud.langfuse.com',
                description: 'The base URL for your Langfuse instance',
            },
            {
                displayName: 'Public Key',
                name: 'publicKey',
                type: 'string',
                typeOptions: { password: true },
                required: true,
                default: '',
                description: 'Langfuse public API key (used as username for Basic Auth)',
            },
            {
                displayName: 'Secret Key',
                name: 'secretKey',
                type: 'string',
                typeOptions: {
                    password: true,
                },
                required: true,
                default: '',
                description: 'Langfuse secret API key (used as password for Basic Auth)',
            },
        ];
        this.authenticate = {
            type: 'generic',
            properties: {
                auth: {
                    username: '={{$credentials.publicKey}}',
                    password: '={{$credentials.secretKey}}',
                },
            },
        };
        this.test = {
            request: {
                baseURL: '={{$credentials.host}}',
                url: '/api/public/projects',
                method: 'GET',
            },
        };
    }
}
exports.LangfuseApi = LangfuseApi;
//# sourceMappingURL=LangfuseApi.credentials.js.map
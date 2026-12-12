import editorial from "./editorial.js";
import features from "./features.js";
export default {fetch(request,env,ctx){return features.fetch(request,env,editorial)},scheduled(controller,env,ctx){if(controller.cron==="29 */6 * * *")ctx.waitUntil(features.syncProjects(env));else editorial.scheduled(controller,env,ctx)}};

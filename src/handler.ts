import { APIGatewayProxyEventV2, Context } from "aws-lambda";

export async function handler(event: APIGatewayProxyEventV2, context: Context) {
  return {
    message: "hello world there!",
    event,
    context,
  };
}

import { Construct } from "constructs";
import { LambdaConstruct } from "./lambda-construct";
import { HttpApi, HttpMethod } from "aws-cdk-lib/aws-apigatewayv2";
import { HttpLambdaIntegration } from "aws-cdk-lib/aws-apigatewayv2-integrations";
import { CfnOutput, Stack } from "aws-cdk-lib";

export class APIGatewayConstruct extends Construct {
  constructor(
    scope: Construct,
    id: string,
    props: {
      lambdaConstruct: LambdaConstruct;
    }
  ) {
    super(scope, id);
    const httpAPI = new HttpApi(this, "fidelite-api-gateway", {
      apiName: "fidelite-api-gateway",
    });

    const lambdaIntegration = new HttpLambdaIntegration(
      "api-lambda-integration",
      props.lambdaConstruct.lambda
    );
    httpAPI.addRoutes({
      path: "/{proxy+}",
      methods: [HttpMethod.ANY],
      integration: lambdaIntegration,
    });

    const INTERNAL_API_HOST = `https://${httpAPI.httpApiId}.execute-api.${
      Stack.of(this).region
    }.${Stack.of(this).urlSuffix}`;

    new CfnOutput(this, "API-gateway-url", {
      description: "The URL of the API",
      value: INTERNAL_API_HOST,
    });

    props.lambdaConstruct.lambda.addEnvironment(
      "INTERNAL_API_HOST",
      INTERNAL_API_HOST
    );
  }
}

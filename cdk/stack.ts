import * as cdk from "aws-cdk-lib/core";
import { Construct } from "constructs";
import { LambdaConstruct } from "./constructs/lambda-construct";
import { APIGatewayConstruct } from "./constructs/api-gateway-construct";
// import * as sqs from 'aws-cdk-lib/aws-sqs';

export class CdkLambdaTemplateStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // The code that defines your stack goes here

    const lambdaConstruct = new LambdaConstruct(this, "LambdaConstruct");
    const apiConstruct = new APIGatewayConstruct(this, "ApiConstruct", {
      lambdaConstruct: lambdaConstruct,
    });
  }
}

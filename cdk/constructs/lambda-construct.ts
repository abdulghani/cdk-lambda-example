import { ICommandHooks, NodejsFunction } from "aws-cdk-lib/aws-lambda-nodejs";
import { Construct } from "constructs";
import * as lambda from "aws-cdk-lib/aws-lambda";
import * as cdk from "aws-cdk-lib";
import fs from "fs";

export class LambdaConstruct extends Construct {
  private lambdaFunction: NodejsFunction;

  constructor(scope: Construct, id: string, props?: any) {
    super(scope, id);

    this.lambdaFunction = new NodejsFunction(this, "FideliteFunction", {
      runtime: lambda.Runtime.NODEJS_22_X,
      code: lambda.Code.fromAsset("dist/lambda"),
      handler: "handler.handler",
      memorySize: Number(process.env.LAMBDA_MEMORY_SIZE) || 128, // to configure from CI
      timeout: cdk.Duration.minutes(2),
      environment: {
        DB_HOST: process.env.DB_HOST || "",
        DB_PORT: process.env.DB_PORT || "",
        DB_USER: process.env.DB_USER || "",
        DB_PASSWORD: process.env.DB_PASSWORD || "",
        DB_NAME: process.env.DB_NAME || "",
      },
      bundling: {
        minify: true,
        sourceMap: true,
        keepNames: true,
        bundleAwsSDK: false,
      },
    });
  }

  public get lambda() {
    return this.lambdaFunction;
  }
}

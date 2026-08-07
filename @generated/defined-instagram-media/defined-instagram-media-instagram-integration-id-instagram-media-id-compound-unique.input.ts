import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class DefinedInstagramMediaInstagramIntegrationIdInstagramMediaIdCompoundUniqueInput {

    @Field(() => String, {nullable:false})
    instagramIntegrationId!: string;

    @Field(() => String, {nullable:false})
    instagramMediaId!: string;
}

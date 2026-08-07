import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedInstagramIntegrationWhereInput } from './defined-instagram-integration-where.input';

@InputType()
export class DefinedInstagramIntegrationNullableRelationFilter {

    @Field(() => DefinedInstagramIntegrationWhereInput, {nullable:true})
    is?: DefinedInstagramIntegrationWhereInput;

    @Field(() => DefinedInstagramIntegrationWhereInput, {nullable:true})
    isNot?: DefinedInstagramIntegrationWhereInput;
}

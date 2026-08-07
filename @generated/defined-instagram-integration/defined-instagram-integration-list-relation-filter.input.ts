import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedInstagramIntegrationWhereInput } from './defined-instagram-integration-where.input';

@InputType()
export class DefinedInstagramIntegrationListRelationFilter {

    @Field(() => DefinedInstagramIntegrationWhereInput, {nullable:true})
    every?: DefinedInstagramIntegrationWhereInput;

    @Field(() => DefinedInstagramIntegrationWhereInput, {nullable:true})
    some?: DefinedInstagramIntegrationWhereInput;

    @Field(() => DefinedInstagramIntegrationWhereInput, {nullable:true})
    none?: DefinedInstagramIntegrationWhereInput;
}

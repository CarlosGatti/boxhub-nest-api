import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedInstagramIntegrationScalarWhereInput } from './defined-instagram-integration-scalar-where.input';
import { Type } from 'class-transformer';
import { DefinedInstagramIntegrationUpdateManyMutationInput } from './defined-instagram-integration-update-many-mutation.input';

@InputType()
export class DefinedInstagramIntegrationUpdateManyWithWhereWithoutConnectedByInput {

    @Field(() => DefinedInstagramIntegrationScalarWhereInput, {nullable:false})
    @Type(() => DefinedInstagramIntegrationScalarWhereInput)
    where!: DefinedInstagramIntegrationScalarWhereInput;

    @Field(() => DefinedInstagramIntegrationUpdateManyMutationInput, {nullable:false})
    @Type(() => DefinedInstagramIntegrationUpdateManyMutationInput)
    data!: DefinedInstagramIntegrationUpdateManyMutationInput;
}

import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedClientScalarWhereInput } from './defined-client-scalar-where.input';
import { Type } from 'class-transformer';
import { DefinedClientUpdateManyMutationInput } from './defined-client-update-many-mutation.input';

@InputType()
export class DefinedClientUpdateManyWithWhereWithoutOrganizationInput {

    @Field(() => DefinedClientScalarWhereInput, {nullable:false})
    @Type(() => DefinedClientScalarWhereInput)
    where!: DefinedClientScalarWhereInput;

    @Field(() => DefinedClientUpdateManyMutationInput, {nullable:false})
    @Type(() => DefinedClientUpdateManyMutationInput)
    data!: DefinedClientUpdateManyMutationInput;
}

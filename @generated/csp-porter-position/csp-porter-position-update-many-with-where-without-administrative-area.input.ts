import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterPositionScalarWhereInput } from './csp-porter-position-scalar-where.input';
import { Type } from 'class-transformer';
import { CspPorterPositionUpdateManyMutationInput } from './csp-porter-position-update-many-mutation.input';

@InputType()
export class CspPorterPositionUpdateManyWithWhereWithoutAdministrativeAreaInput {

    @Field(() => CspPorterPositionScalarWhereInput, {nullable:false})
    @Type(() => CspPorterPositionScalarWhereInput)
    where!: CspPorterPositionScalarWhereInput;

    @Field(() => CspPorterPositionUpdateManyMutationInput, {nullable:false})
    @Type(() => CspPorterPositionUpdateManyMutationInput)
    data!: CspPorterPositionUpdateManyMutationInput;
}

import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDisplaySessionScalarWhereInput } from './csp-display-session-scalar-where.input';
import { Type } from 'class-transformer';
import { CspDisplaySessionUpdateManyMutationInput } from './csp-display-session-update-many-mutation.input';

@InputType()
export class CspDisplaySessionUpdateManyWithWhereWithoutProfileInput {

    @Field(() => CspDisplaySessionScalarWhereInput, {nullable:false})
    @Type(() => CspDisplaySessionScalarWhereInput)
    where!: CspDisplaySessionScalarWhereInput;

    @Field(() => CspDisplaySessionUpdateManyMutationInput, {nullable:false})
    @Type(() => CspDisplaySessionUpdateManyMutationInput)
    data!: CspDisplaySessionUpdateManyMutationInput;
}

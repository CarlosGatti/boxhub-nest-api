import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateTemporaryStatusKind } from '../prisma/csp-inmate-temporary-status-kind.enum';
import { CspInmateCreateNestedOneWithoutTemporaryStatusInput } from '../csp-inmate/csp-inmate-create-nested-one-without-temporary-status.input';

@InputType()
export class CspInmateTemporaryStatusCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => CspInmateTemporaryStatusKind, {nullable:false})
    statusKind!: keyof typeof CspInmateTemporaryStatusKind;

    @Field(() => Date, {nullable:true})
    effectiveAt?: Date | string;

    @Field(() => Date, {nullable:true})
    endedAt?: Date | string;

    @Field(() => String, {nullable:true})
    note?: string;

    @Field(() => CspInmateCreateNestedOneWithoutTemporaryStatusInput, {nullable:false})
    inmate!: CspInmateCreateNestedOneWithoutTemporaryStatusInput;
}

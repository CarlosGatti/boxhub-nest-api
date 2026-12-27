import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateTemporaryStatusKind } from '../prisma/csp-inmate-temporary-status-kind.enum';

@InputType()
export class CspInmateTemporaryStatusUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    inmateId!: string;

    @Field(() => CspInmateTemporaryStatusKind, {nullable:false})
    statusKind!: keyof typeof CspInmateTemporaryStatusKind;

    @Field(() => Date, {nullable:true})
    effectiveAt?: Date | string;

    @Field(() => Date, {nullable:true})
    endedAt?: Date | string;

    @Field(() => String, {nullable:true})
    note?: string;
}

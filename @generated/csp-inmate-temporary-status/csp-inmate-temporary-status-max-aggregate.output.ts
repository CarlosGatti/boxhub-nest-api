import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspInmateTemporaryStatusKind } from '../prisma/csp-inmate-temporary-status-kind.enum';

@ObjectType()
export class CspInmateTemporaryStatusMaxAggregate {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    inmateId?: string;

    @Field(() => CspInmateTemporaryStatusKind, {nullable:true})
    statusKind?: keyof typeof CspInmateTemporaryStatusKind;

    @Field(() => Date, {nullable:true})
    effectiveAt?: Date | string;

    @Field(() => Date, {nullable:true})
    endedAt?: Date | string;

    @Field(() => String, {nullable:true})
    note?: string;
}

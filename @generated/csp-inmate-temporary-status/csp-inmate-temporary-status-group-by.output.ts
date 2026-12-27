import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspInmateTemporaryStatusKind } from '../prisma/csp-inmate-temporary-status-kind.enum';
import { CspInmateTemporaryStatusCountAggregate } from './csp-inmate-temporary-status-count-aggregate.output';
import { CspInmateTemporaryStatusMinAggregate } from './csp-inmate-temporary-status-min-aggregate.output';
import { CspInmateTemporaryStatusMaxAggregate } from './csp-inmate-temporary-status-max-aggregate.output';

@ObjectType()
export class CspInmateTemporaryStatusGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    inmateId!: string;

    @Field(() => CspInmateTemporaryStatusKind, {nullable:false})
    statusKind!: keyof typeof CspInmateTemporaryStatusKind;

    @Field(() => Date, {nullable:false})
    effectiveAt!: Date | string;

    @Field(() => Date, {nullable:true})
    endedAt?: Date | string;

    @Field(() => String, {nullable:true})
    note?: string;

    @Field(() => CspInmateTemporaryStatusCountAggregate, {nullable:true})
    _count?: CspInmateTemporaryStatusCountAggregate;

    @Field(() => CspInmateTemporaryStatusMinAggregate, {nullable:true})
    _min?: CspInmateTemporaryStatusMinAggregate;

    @Field(() => CspInmateTemporaryStatusMaxAggregate, {nullable:true})
    _max?: CspInmateTemporaryStatusMaxAggregate;
}

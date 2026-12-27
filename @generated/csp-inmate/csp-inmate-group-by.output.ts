import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspInmateRecordStatus } from '../prisma/csp-inmate-record-status.enum';
import { CspInmateCountAggregate } from './csp-inmate-count-aggregate.output';
import { CspInmateMinAggregate } from './csp-inmate-min-aggregate.output';
import { CspInmateMaxAggregate } from './csp-inmate-max-aggregate.output';

@ObjectType()
export class CspInmateGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => String, {nullable:false})
    institutionalId!: string;

    @Field(() => String, {nullable:false})
    firstName!: string;

    @Field(() => String, {nullable:false})
    lastName!: string;

    @Field(() => CspInmateRecordStatus, {nullable:false})
    recordStatus!: keyof typeof CspInmateRecordStatus;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => Date, {nullable:true})
    archivedAt?: Date | string;

    @Field(() => CspInmateCountAggregate, {nullable:true})
    _count?: CspInmateCountAggregate;

    @Field(() => CspInmateMinAggregate, {nullable:true})
    _min?: CspInmateMinAggregate;

    @Field(() => CspInmateMaxAggregate, {nullable:true})
    _max?: CspInmateMaxAggregate;
}

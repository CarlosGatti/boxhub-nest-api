import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspInmateRecordStatus } from '../prisma/csp-inmate-record-status.enum';

@ObjectType()
export class CspInmateMinAggregate {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    facilityId?: string;

    @Field(() => String, {nullable:true})
    institutionalId?: string;

    @Field(() => String, {nullable:true})
    firstName?: string;

    @Field(() => String, {nullable:true})
    lastName?: string;

    @Field(() => CspInmateRecordStatus, {nullable:true})
    recordStatus?: keyof typeof CspInmateRecordStatus;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    archivedAt?: Date | string;
}

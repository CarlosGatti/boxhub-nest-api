import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspScheduleRevisionStatus } from '../prisma/csp-schedule-revision-status.enum';

@ObjectType()
export class CspScheduleRevisionMaxAggregate {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    scheduleMonthId?: string;

    @Field(() => Int, {nullable:true})
    version?: number;

    @Field(() => CspScheduleRevisionStatus, {nullable:true})
    status?: keyof typeof CspScheduleRevisionStatus;

    @Field(() => Int, {nullable:true})
    lockVersion?: number;

    @Field(() => Int, {nullable:true})
    createdByUserId?: number;

    @Field(() => Date, {nullable:true})
    publishedAt?: Date | string;

    @Field(() => String, {nullable:true})
    publishReason?: string;

    @Field(() => String, {nullable:true})
    parentRevisionId?: string;

    @Field(() => String, {nullable:true})
    correctionNote?: string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;
}

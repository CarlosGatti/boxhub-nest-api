import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspScheduleRevisionStatus } from '../prisma/csp-schedule-revision-status.enum';

@InputType()
export class CspScheduleRevisionCreateManyInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    scheduleMonthId!: string;

    @Field(() => Int, {nullable:false})
    version!: number;

    @Field(() => CspScheduleRevisionStatus, {nullable:false})
    status!: keyof typeof CspScheduleRevisionStatus;

    @Field(() => Int, {nullable:true})
    lockVersion?: number;

    @Field(() => Int, {nullable:false})
    createdByUserId!: number;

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

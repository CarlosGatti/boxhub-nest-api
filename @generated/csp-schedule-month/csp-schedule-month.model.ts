import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspScheduleUnit } from '../csp-schedule-unit/csp-schedule-unit.model';
import { CspScheduleRevision } from '../csp-schedule-revision/csp-schedule-revision.model';
import { CspScheduleMonthCount } from './csp-schedule-month-count.output';

@ObjectType()
export class CspScheduleMonth {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => Int, {nullable:false})
    year!: number;

    @Field(() => Int, {nullable:false})
    month!: number;

    @Field(() => String, {nullable:true})
    publishedRevisionId!: string | null;

    @Field(() => CspScheduleUnit, {nullable:false})
    unit?: CspScheduleUnit;

    @Field(() => [CspScheduleRevision], {nullable:true})
    revisions?: Array<CspScheduleRevision>;

    @Field(() => CspScheduleRevision, {nullable:true})
    publishedRevision?: CspScheduleRevision | null;

    @Field(() => CspScheduleMonthCount, {nullable:false})
    _count?: CspScheduleMonthCount;
}

import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAuditEventWhereInput } from './csp-schedule-audit-event-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { JsonNullableFilter } from '../prisma/json-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { CspScheduleRevisionNullableRelationFilter } from '../csp-schedule-revision/csp-schedule-revision-nullable-relation-filter.input';
import { UserRelationFilter } from '../user/user-relation-filter.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleAuditEventWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => [CspScheduleAuditEventWhereInput], {nullable:true})
    AND?: Array<CspScheduleAuditEventWhereInput>;

    @Field(() => [CspScheduleAuditEventWhereInput], {nullable:true})
    OR?: Array<CspScheduleAuditEventWhereInput>;

    @Field(() => [CspScheduleAuditEventWhereInput], {nullable:true})
    NOT?: Array<CspScheduleAuditEventWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    unitId?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    revisionId?: StringNullableFilter;

    @Field(() => IntFilter, {nullable:true})
    actorUserId?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    action?: StringFilter;

    @Field(() => JsonNullableFilter, {nullable:true})
    payload?: JsonNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => CspScheduleRevisionNullableRelationFilter, {nullable:true})
    revision?: CspScheduleRevisionNullableRelationFilter;

    @Field(() => UserRelationFilter, {nullable:true})
    @Type(() => UserRelationFilter)
    actor?: UserRelationFilter;
}

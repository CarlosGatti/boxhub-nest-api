import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsAuditEventWhereInput } from './csp-operations-audit-event-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { JsonNullableFilter } from '../prisma/json-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { CspOperationsFacilityRelationFilter } from '../csp-operations-facility/csp-operations-facility-relation-filter.input';
import { UserRelationFilter } from '../user/user-relation-filter.input';
import { Type } from 'class-transformer';

@InputType()
export class CspOperationsAuditEventWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => [CspOperationsAuditEventWhereInput], {nullable:true})
    AND?: Array<CspOperationsAuditEventWhereInput>;

    @Field(() => [CspOperationsAuditEventWhereInput], {nullable:true})
    OR?: Array<CspOperationsAuditEventWhereInput>;

    @Field(() => [CspOperationsAuditEventWhereInput], {nullable:true})
    NOT?: Array<CspOperationsAuditEventWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    facilityId?: StringFilter;

    @Field(() => IntFilter, {nullable:true})
    actorUserId?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    action?: StringFilter;

    @Field(() => JsonNullableFilter, {nullable:true})
    payload?: JsonNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => CspOperationsFacilityRelationFilter, {nullable:true})
    facility?: CspOperationsFacilityRelationFilter;

    @Field(() => UserRelationFilter, {nullable:true})
    @Type(() => UserRelationFilter)
    actor?: UserRelationFilter;
}

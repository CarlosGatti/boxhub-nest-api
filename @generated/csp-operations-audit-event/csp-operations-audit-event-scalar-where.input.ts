import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { JsonNullableFilter } from '../prisma/json-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';

@InputType()
export class CspOperationsAuditEventScalarWhereInput {

    @Field(() => [CspOperationsAuditEventScalarWhereInput], {nullable:true})
    AND?: Array<CspOperationsAuditEventScalarWhereInput>;

    @Field(() => [CspOperationsAuditEventScalarWhereInput], {nullable:true})
    OR?: Array<CspOperationsAuditEventScalarWhereInput>;

    @Field(() => [CspOperationsAuditEventScalarWhereInput], {nullable:true})
    NOT?: Array<CspOperationsAuditEventScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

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
}

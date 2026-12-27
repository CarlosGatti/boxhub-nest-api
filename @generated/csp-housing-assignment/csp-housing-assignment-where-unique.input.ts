import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingAssignmentWhereInput } from './csp-housing-assignment-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { CspInmateRelationFilter } from '../csp-inmate/csp-inmate-relation-filter.input';
import { CspHousingCellRelationFilter } from '../csp-housing-cell/csp-housing-cell-relation-filter.input';
import { UserNullableRelationFilter } from '../user/user-nullable-relation-filter.input';
import { Type } from 'class-transformer';

@InputType()
export class CspHousingAssignmentWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => [CspHousingAssignmentWhereInput], {nullable:true})
    AND?: Array<CspHousingAssignmentWhereInput>;

    @Field(() => [CspHousingAssignmentWhereInput], {nullable:true})
    OR?: Array<CspHousingAssignmentWhereInput>;

    @Field(() => [CspHousingAssignmentWhereInput], {nullable:true})
    NOT?: Array<CspHousingAssignmentWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    inmateId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    cellId?: StringFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    startedAt?: DateTimeFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    endedAt?: DateTimeNullableFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    verifiedAt?: DateTimeNullableFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    verifiedByUserId?: IntNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    note?: StringNullableFilter;

    @Field(() => CspInmateRelationFilter, {nullable:true})
    inmate?: CspInmateRelationFilter;

    @Field(() => CspHousingCellRelationFilter, {nullable:true})
    cell?: CspHousingCellRelationFilter;

    @Field(() => UserNullableRelationFilter, {nullable:true})
    @Type(() => UserNullableRelationFilter)
    verifiedBy?: UserNullableRelationFilter;
}

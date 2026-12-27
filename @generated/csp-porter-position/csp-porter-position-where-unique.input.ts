import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterPositionFacilityIdCodeCompoundUniqueInput } from './csp-porter-position-facility-id-code-compound-unique.input';
import { CspPorterPositionWhereInput } from './csp-porter-position-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { CspOperationsFacilityRelationFilter } from '../csp-operations-facility/csp-operations-facility-relation-filter.input';
import { CspAdministrativeAreaNullableRelationFilter } from '../csp-administrative-area/csp-administrative-area-nullable-relation-filter.input';
import { CspPorterAssignmentListRelationFilter } from '../csp-porter-assignment/csp-porter-assignment-list-relation-filter.input';

@InputType()
export class CspPorterPositionWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => CspPorterPositionFacilityIdCodeCompoundUniqueInput, {nullable:true})
    facilityId_code?: CspPorterPositionFacilityIdCodeCompoundUniqueInput;

    @Field(() => [CspPorterPositionWhereInput], {nullable:true})
    AND?: Array<CspPorterPositionWhereInput>;

    @Field(() => [CspPorterPositionWhereInput], {nullable:true})
    OR?: Array<CspPorterPositionWhereInput>;

    @Field(() => [CspPorterPositionWhereInput], {nullable:true})
    NOT?: Array<CspPorterPositionWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    facilityId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    code?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    label?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    description?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    administrativeAreaId?: StringNullableFilter;

    @Field(() => IntFilter, {nullable:true})
    maxActiveAssignments?: IntFilter;

    @Field(() => BoolFilter, {nullable:true})
    active?: BoolFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => CspOperationsFacilityRelationFilter, {nullable:true})
    facility?: CspOperationsFacilityRelationFilter;

    @Field(() => CspAdministrativeAreaNullableRelationFilter, {nullable:true})
    administrativeArea?: CspAdministrativeAreaNullableRelationFilter;

    @Field(() => CspPorterAssignmentListRelationFilter, {nullable:true})
    assignments?: CspPorterAssignmentListRelationFilter;
}

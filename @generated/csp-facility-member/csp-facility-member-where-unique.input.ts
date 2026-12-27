import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspFacilityMemberFacilityIdUserIdCompoundUniqueInput } from './csp-facility-member-facility-id-user-id-compound-unique.input';
import { CspFacilityMemberWhereInput } from './csp-facility-member-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { EnumCspFacilityRoleFilter } from '../prisma/enum-csp-facility-role-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { CspOperationsFacilityRelationFilter } from '../csp-operations-facility/csp-operations-facility-relation-filter.input';
import { UserRelationFilter } from '../user/user-relation-filter.input';
import { Type } from 'class-transformer';

@InputType()
export class CspFacilityMemberWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => CspFacilityMemberFacilityIdUserIdCompoundUniqueInput, {nullable:true})
    facilityId_userId?: CspFacilityMemberFacilityIdUserIdCompoundUniqueInput;

    @Field(() => [CspFacilityMemberWhereInput], {nullable:true})
    AND?: Array<CspFacilityMemberWhereInput>;

    @Field(() => [CspFacilityMemberWhereInput], {nullable:true})
    OR?: Array<CspFacilityMemberWhereInput>;

    @Field(() => [CspFacilityMemberWhereInput], {nullable:true})
    NOT?: Array<CspFacilityMemberWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    facilityId?: StringFilter;

    @Field(() => IntFilter, {nullable:true})
    userId?: IntFilter;

    @Field(() => EnumCspFacilityRoleFilter, {nullable:true})
    role?: EnumCspFacilityRoleFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => CspOperationsFacilityRelationFilter, {nullable:true})
    facility?: CspOperationsFacilityRelationFilter;

    @Field(() => UserRelationFilter, {nullable:true})
    @Type(() => UserRelationFilter)
    user?: UserRelationFilter;
}

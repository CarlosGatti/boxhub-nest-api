import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAdministrativeAreaFacilityIdCodeCompoundUniqueInput } from './csp-administrative-area-facility-id-code-compound-unique.input';
import { CspAdministrativeAreaWhereInput } from './csp-administrative-area-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { EnumCspAdministrativeAreaTypeFilter } from '../prisma/enum-csp-administrative-area-type-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { CspOperationsFacilityRelationFilter } from '../csp-operations-facility/csp-operations-facility-relation-filter.input';
import { CspPorterPositionListRelationFilter } from '../csp-porter-position/csp-porter-position-list-relation-filter.input';

@InputType()
export class CspAdministrativeAreaWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => CspAdministrativeAreaFacilityIdCodeCompoundUniqueInput, {nullable:true})
    facilityId_code?: CspAdministrativeAreaFacilityIdCodeCompoundUniqueInput;

    @Field(() => [CspAdministrativeAreaWhereInput], {nullable:true})
    AND?: Array<CspAdministrativeAreaWhereInput>;

    @Field(() => [CspAdministrativeAreaWhereInput], {nullable:true})
    OR?: Array<CspAdministrativeAreaWhereInput>;

    @Field(() => [CspAdministrativeAreaWhereInput], {nullable:true})
    NOT?: Array<CspAdministrativeAreaWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    facilityId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    code?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    label?: StringFilter;

    @Field(() => EnumCspAdministrativeAreaTypeFilter, {nullable:true})
    areaType?: EnumCspAdministrativeAreaTypeFilter;

    @Field(() => IntFilter, {nullable:true})
    sortOrder?: IntFilter;

    @Field(() => BoolFilter, {nullable:true})
    active?: BoolFilter;

    @Field(() => CspOperationsFacilityRelationFilter, {nullable:true})
    facility?: CspOperationsFacilityRelationFilter;

    @Field(() => CspPorterPositionListRelationFilter, {nullable:true})
    porterPositions?: CspPorterPositionListRelationFilter;
}

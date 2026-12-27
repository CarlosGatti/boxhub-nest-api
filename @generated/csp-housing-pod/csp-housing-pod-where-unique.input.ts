import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingPodFacilityIdCodeCompoundUniqueInput } from './csp-housing-pod-facility-id-code-compound-unique.input';
import { CspHousingPodWhereInput } from './csp-housing-pod-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { CspOperationsFacilityRelationFilter } from '../csp-operations-facility/csp-operations-facility-relation-filter.input';
import { CspHousingDayroomListRelationFilter } from '../csp-housing-dayroom/csp-housing-dayroom-list-relation-filter.input';

@InputType()
export class CspHousingPodWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => CspHousingPodFacilityIdCodeCompoundUniqueInput, {nullable:true})
    facilityId_code?: CspHousingPodFacilityIdCodeCompoundUniqueInput;

    @Field(() => [CspHousingPodWhereInput], {nullable:true})
    AND?: Array<CspHousingPodWhereInput>;

    @Field(() => [CspHousingPodWhereInput], {nullable:true})
    OR?: Array<CspHousingPodWhereInput>;

    @Field(() => [CspHousingPodWhereInput], {nullable:true})
    NOT?: Array<CspHousingPodWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    facilityId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    code?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    label?: StringFilter;

    @Field(() => IntFilter, {nullable:true})
    sortOrder?: IntFilter;

    @Field(() => BoolFilter, {nullable:true})
    active?: BoolFilter;

    @Field(() => CspOperationsFacilityRelationFilter, {nullable:true})
    facility?: CspOperationsFacilityRelationFilter;

    @Field(() => CspHousingDayroomListRelationFilter, {nullable:true})
    dayrooms?: CspHousingDayroomListRelationFilter;
}

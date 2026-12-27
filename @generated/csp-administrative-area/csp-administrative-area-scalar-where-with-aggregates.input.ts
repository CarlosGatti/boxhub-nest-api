import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { EnumCspAdministrativeAreaTypeWithAggregatesFilter } from '../prisma/enum-csp-administrative-area-type-with-aggregates-filter.input';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { BoolWithAggregatesFilter } from '../prisma/bool-with-aggregates-filter.input';

@InputType()
export class CspAdministrativeAreaScalarWhereWithAggregatesInput {

    @Field(() => [CspAdministrativeAreaScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspAdministrativeAreaScalarWhereWithAggregatesInput>;

    @Field(() => [CspAdministrativeAreaScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspAdministrativeAreaScalarWhereWithAggregatesInput>;

    @Field(() => [CspAdministrativeAreaScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspAdministrativeAreaScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    facilityId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    code?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    label?: StringWithAggregatesFilter;

    @Field(() => EnumCspAdministrativeAreaTypeWithAggregatesFilter, {nullable:true})
    areaType?: EnumCspAdministrativeAreaTypeWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    sortOrder?: IntWithAggregatesFilter;

    @Field(() => BoolWithAggregatesFilter, {nullable:true})
    active?: BoolWithAggregatesFilter;
}

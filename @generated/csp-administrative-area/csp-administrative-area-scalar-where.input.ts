import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { EnumCspAdministrativeAreaTypeFilter } from '../prisma/enum-csp-administrative-area-type-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';

@InputType()
export class CspAdministrativeAreaScalarWhereInput {

    @Field(() => [CspAdministrativeAreaScalarWhereInput], {nullable:true})
    AND?: Array<CspAdministrativeAreaScalarWhereInput>;

    @Field(() => [CspAdministrativeAreaScalarWhereInput], {nullable:true})
    OR?: Array<CspAdministrativeAreaScalarWhereInput>;

    @Field(() => [CspAdministrativeAreaScalarWhereInput], {nullable:true})
    NOT?: Array<CspAdministrativeAreaScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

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
}

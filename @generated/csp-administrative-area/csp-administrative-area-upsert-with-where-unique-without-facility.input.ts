import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspAdministrativeAreaWhereUniqueInput } from './csp-administrative-area-where-unique.input';
import { Type } from 'class-transformer';
import { CspAdministrativeAreaUpdateWithoutFacilityInput } from './csp-administrative-area-update-without-facility.input';
import { CspAdministrativeAreaCreateWithoutFacilityInput } from './csp-administrative-area-create-without-facility.input';

@InputType()
export class CspAdministrativeAreaUpsertWithWhereUniqueWithoutFacilityInput {

    @Field(() => CspAdministrativeAreaWhereUniqueInput, {nullable:false})
    @Type(() => CspAdministrativeAreaWhereUniqueInput)
    where!: Prisma.AtLeast<CspAdministrativeAreaWhereUniqueInput, 'id' | 'facilityId_code'>;

    @Field(() => CspAdministrativeAreaUpdateWithoutFacilityInput, {nullable:false})
    @Type(() => CspAdministrativeAreaUpdateWithoutFacilityInput)
    update!: CspAdministrativeAreaUpdateWithoutFacilityInput;

    @Field(() => CspAdministrativeAreaCreateWithoutFacilityInput, {nullable:false})
    @Type(() => CspAdministrativeAreaCreateWithoutFacilityInput)
    create!: CspAdministrativeAreaCreateWithoutFacilityInput;
}

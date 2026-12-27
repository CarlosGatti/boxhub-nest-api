import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspInmateWhereUniqueInput } from './csp-inmate-where-unique.input';
import { Type } from 'class-transformer';
import { CspInmateUpdateWithoutFacilityInput } from './csp-inmate-update-without-facility.input';

@InputType()
export class CspInmateUpdateWithWhereUniqueWithoutFacilityInput {

    @Field(() => CspInmateWhereUniqueInput, {nullable:false})
    @Type(() => CspInmateWhereUniqueInput)
    where!: Prisma.AtLeast<CspInmateWhereUniqueInput, 'id' | 'facilityId_institutionalId'>;

    @Field(() => CspInmateUpdateWithoutFacilityInput, {nullable:false})
    @Type(() => CspInmateUpdateWithoutFacilityInput)
    data!: CspInmateUpdateWithoutFacilityInput;
}

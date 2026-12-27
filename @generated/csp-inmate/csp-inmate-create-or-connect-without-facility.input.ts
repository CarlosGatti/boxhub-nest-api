import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspInmateWhereUniqueInput } from './csp-inmate-where-unique.input';
import { Type } from 'class-transformer';
import { CspInmateCreateWithoutFacilityInput } from './csp-inmate-create-without-facility.input';

@InputType()
export class CspInmateCreateOrConnectWithoutFacilityInput {

    @Field(() => CspInmateWhereUniqueInput, {nullable:false})
    @Type(() => CspInmateWhereUniqueInput)
    where!: Prisma.AtLeast<CspInmateWhereUniqueInput, 'id' | 'facilityId_institutionalId'>;

    @Field(() => CspInmateCreateWithoutFacilityInput, {nullable:false})
    @Type(() => CspInmateCreateWithoutFacilityInput)
    create!: CspInmateCreateWithoutFacilityInput;
}

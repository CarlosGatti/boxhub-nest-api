import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspDisplayProfileWhereUniqueInput } from './csp-display-profile-where-unique.input';
import { Type } from 'class-transformer';
import { CspDisplayProfileCreateWithoutFacilityInput } from './csp-display-profile-create-without-facility.input';

@InputType()
export class CspDisplayProfileCreateOrConnectWithoutFacilityInput {

    @Field(() => CspDisplayProfileWhereUniqueInput, {nullable:false})
    @Type(() => CspDisplayProfileWhereUniqueInput)
    where!: Prisma.AtLeast<CspDisplayProfileWhereUniqueInput, 'id' | 'facilityId_code'>;

    @Field(() => CspDisplayProfileCreateWithoutFacilityInput, {nullable:false})
    @Type(() => CspDisplayProfileCreateWithoutFacilityInput)
    create!: CspDisplayProfileCreateWithoutFacilityInput;
}

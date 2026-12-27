import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspFacilityMemberWhereUniqueInput } from './csp-facility-member-where-unique.input';
import { Type } from 'class-transformer';
import { CspFacilityMemberCreateWithoutFacilityInput } from './csp-facility-member-create-without-facility.input';

@InputType()
export class CspFacilityMemberCreateOrConnectWithoutFacilityInput {

    @Field(() => CspFacilityMemberWhereUniqueInput, {nullable:false})
    @Type(() => CspFacilityMemberWhereUniqueInput)
    where!: Prisma.AtLeast<CspFacilityMemberWhereUniqueInput, 'id' | 'facilityId_userId'>;

    @Field(() => CspFacilityMemberCreateWithoutFacilityInput, {nullable:false})
    @Type(() => CspFacilityMemberCreateWithoutFacilityInput)
    create!: CspFacilityMemberCreateWithoutFacilityInput;
}

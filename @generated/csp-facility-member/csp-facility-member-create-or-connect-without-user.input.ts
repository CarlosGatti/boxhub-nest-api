import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspFacilityMemberWhereUniqueInput } from './csp-facility-member-where-unique.input';
import { Type } from 'class-transformer';
import { CspFacilityMemberCreateWithoutUserInput } from './csp-facility-member-create-without-user.input';

@InputType()
export class CspFacilityMemberCreateOrConnectWithoutUserInput {

    @Field(() => CspFacilityMemberWhereUniqueInput, {nullable:false})
    @Type(() => CspFacilityMemberWhereUniqueInput)
    where!: Prisma.AtLeast<CspFacilityMemberWhereUniqueInput, 'id' | 'facilityId_userId'>;

    @Field(() => CspFacilityMemberCreateWithoutUserInput, {nullable:false})
    @Type(() => CspFacilityMemberCreateWithoutUserInput)
    create!: CspFacilityMemberCreateWithoutUserInput;
}

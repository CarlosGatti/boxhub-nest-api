import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspHousingPodWhereUniqueInput } from './csp-housing-pod-where-unique.input';
import { Type } from 'class-transformer';
import { CspHousingPodCreateWithoutDayroomsInput } from './csp-housing-pod-create-without-dayrooms.input';

@InputType()
export class CspHousingPodCreateOrConnectWithoutDayroomsInput {

    @Field(() => CspHousingPodWhereUniqueInput, {nullable:false})
    @Type(() => CspHousingPodWhereUniqueInput)
    where!: Prisma.AtLeast<CspHousingPodWhereUniqueInput, 'id' | 'facilityId_code'>;

    @Field(() => CspHousingPodCreateWithoutDayroomsInput, {nullable:false})
    @Type(() => CspHousingPodCreateWithoutDayroomsInput)
    create!: CspHousingPodCreateWithoutDayroomsInput;
}

import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingPodCreateWithoutDayroomsInput } from './csp-housing-pod-create-without-dayrooms.input';
import { Type } from 'class-transformer';
import { CspHousingPodCreateOrConnectWithoutDayroomsInput } from './csp-housing-pod-create-or-connect-without-dayrooms.input';
import { Prisma } from '@prisma/client';
import { CspHousingPodWhereUniqueInput } from './csp-housing-pod-where-unique.input';

@InputType()
export class CspHousingPodCreateNestedOneWithoutDayroomsInput {

    @Field(() => CspHousingPodCreateWithoutDayroomsInput, {nullable:true})
    @Type(() => CspHousingPodCreateWithoutDayroomsInput)
    create?: CspHousingPodCreateWithoutDayroomsInput;

    @Field(() => CspHousingPodCreateOrConnectWithoutDayroomsInput, {nullable:true})
    @Type(() => CspHousingPodCreateOrConnectWithoutDayroomsInput)
    connectOrCreate?: CspHousingPodCreateOrConnectWithoutDayroomsInput;

    @Field(() => CspHousingPodWhereUniqueInput, {nullable:true})
    @Type(() => CspHousingPodWhereUniqueInput)
    connect?: Prisma.AtLeast<CspHousingPodWhereUniqueInput, 'id' | 'facilityId_code'>;
}

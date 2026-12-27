import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingPodCreateWithoutDayroomsInput } from './csp-housing-pod-create-without-dayrooms.input';
import { Type } from 'class-transformer';
import { CspHousingPodCreateOrConnectWithoutDayroomsInput } from './csp-housing-pod-create-or-connect-without-dayrooms.input';
import { CspHousingPodUpsertWithoutDayroomsInput } from './csp-housing-pod-upsert-without-dayrooms.input';
import { Prisma } from '@prisma/client';
import { CspHousingPodWhereUniqueInput } from './csp-housing-pod-where-unique.input';
import { CspHousingPodUpdateToOneWithWhereWithoutDayroomsInput } from './csp-housing-pod-update-to-one-with-where-without-dayrooms.input';

@InputType()
export class CspHousingPodUpdateOneRequiredWithoutDayroomsNestedInput {

    @Field(() => CspHousingPodCreateWithoutDayroomsInput, {nullable:true})
    @Type(() => CspHousingPodCreateWithoutDayroomsInput)
    create?: CspHousingPodCreateWithoutDayroomsInput;

    @Field(() => CspHousingPodCreateOrConnectWithoutDayroomsInput, {nullable:true})
    @Type(() => CspHousingPodCreateOrConnectWithoutDayroomsInput)
    connectOrCreate?: CspHousingPodCreateOrConnectWithoutDayroomsInput;

    @Field(() => CspHousingPodUpsertWithoutDayroomsInput, {nullable:true})
    @Type(() => CspHousingPodUpsertWithoutDayroomsInput)
    upsert?: CspHousingPodUpsertWithoutDayroomsInput;

    @Field(() => CspHousingPodWhereUniqueInput, {nullable:true})
    @Type(() => CspHousingPodWhereUniqueInput)
    connect?: Prisma.AtLeast<CspHousingPodWhereUniqueInput, 'id' | 'facilityId_code'>;

    @Field(() => CspHousingPodUpdateToOneWithWhereWithoutDayroomsInput, {nullable:true})
    @Type(() => CspHousingPodUpdateToOneWithWhereWithoutDayroomsInput)
    update?: CspHousingPodUpdateToOneWithWhereWithoutDayroomsInput;
}

import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityCreateWithoutRequestsInput } from './csp-operations-facility-create-without-requests.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateOrConnectWithoutRequestsInput } from './csp-operations-facility-create-or-connect-without-requests.input';
import { CspOperationsFacilityUpsertWithoutRequestsInput } from './csp-operations-facility-upsert-without-requests.input';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';
import { CspOperationsFacilityUpdateToOneWithWhereWithoutRequestsInput } from './csp-operations-facility-update-to-one-with-where-without-requests.input';

@InputType()
export class CspOperationsFacilityUpdateOneRequiredWithoutRequestsNestedInput {

    @Field(() => CspOperationsFacilityCreateWithoutRequestsInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateWithoutRequestsInput)
    create?: CspOperationsFacilityCreateWithoutRequestsInput;

    @Field(() => CspOperationsFacilityCreateOrConnectWithoutRequestsInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateOrConnectWithoutRequestsInput)
    connectOrCreate?: CspOperationsFacilityCreateOrConnectWithoutRequestsInput;

    @Field(() => CspOperationsFacilityUpsertWithoutRequestsInput, {nullable:true})
    @Type(() => CspOperationsFacilityUpsertWithoutRequestsInput)
    upsert?: CspOperationsFacilityUpsertWithoutRequestsInput;

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    connect?: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;

    @Field(() => CspOperationsFacilityUpdateToOneWithWhereWithoutRequestsInput, {nullable:true})
    @Type(() => CspOperationsFacilityUpdateToOneWithWhereWithoutRequestsInput)
    update?: CspOperationsFacilityUpdateToOneWithWhereWithoutRequestsInput;
}

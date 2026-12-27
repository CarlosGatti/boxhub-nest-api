import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityCreateWithoutPorterPositionsInput } from './csp-operations-facility-create-without-porter-positions.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateOrConnectWithoutPorterPositionsInput } from './csp-operations-facility-create-or-connect-without-porter-positions.input';
import { CspOperationsFacilityUpsertWithoutPorterPositionsInput } from './csp-operations-facility-upsert-without-porter-positions.input';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';
import { CspOperationsFacilityUpdateToOneWithWhereWithoutPorterPositionsInput } from './csp-operations-facility-update-to-one-with-where-without-porter-positions.input';

@InputType()
export class CspOperationsFacilityUpdateOneRequiredWithoutPorterPositionsNestedInput {

    @Field(() => CspOperationsFacilityCreateWithoutPorterPositionsInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateWithoutPorterPositionsInput)
    create?: CspOperationsFacilityCreateWithoutPorterPositionsInput;

    @Field(() => CspOperationsFacilityCreateOrConnectWithoutPorterPositionsInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateOrConnectWithoutPorterPositionsInput)
    connectOrCreate?: CspOperationsFacilityCreateOrConnectWithoutPorterPositionsInput;

    @Field(() => CspOperationsFacilityUpsertWithoutPorterPositionsInput, {nullable:true})
    @Type(() => CspOperationsFacilityUpsertWithoutPorterPositionsInput)
    upsert?: CspOperationsFacilityUpsertWithoutPorterPositionsInput;

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    connect?: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;

    @Field(() => CspOperationsFacilityUpdateToOneWithWhereWithoutPorterPositionsInput, {nullable:true})
    @Type(() => CspOperationsFacilityUpdateToOneWithWhereWithoutPorterPositionsInput)
    update?: CspOperationsFacilityUpdateToOneWithWhereWithoutPorterPositionsInput;
}

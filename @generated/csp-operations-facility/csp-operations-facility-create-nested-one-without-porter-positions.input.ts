import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityCreateWithoutPorterPositionsInput } from './csp-operations-facility-create-without-porter-positions.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateOrConnectWithoutPorterPositionsInput } from './csp-operations-facility-create-or-connect-without-porter-positions.input';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';

@InputType()
export class CspOperationsFacilityCreateNestedOneWithoutPorterPositionsInput {

    @Field(() => CspOperationsFacilityCreateWithoutPorterPositionsInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateWithoutPorterPositionsInput)
    create?: CspOperationsFacilityCreateWithoutPorterPositionsInput;

    @Field(() => CspOperationsFacilityCreateOrConnectWithoutPorterPositionsInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateOrConnectWithoutPorterPositionsInput)
    connectOrCreate?: CspOperationsFacilityCreateOrConnectWithoutPorterPositionsInput;

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    connect?: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;
}

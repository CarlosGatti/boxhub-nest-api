import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityCreateWithoutHandoffsInput } from './csp-operations-facility-create-without-handoffs.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateOrConnectWithoutHandoffsInput } from './csp-operations-facility-create-or-connect-without-handoffs.input';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';

@InputType()
export class CspOperationsFacilityCreateNestedOneWithoutHandoffsInput {

    @Field(() => CspOperationsFacilityCreateWithoutHandoffsInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateWithoutHandoffsInput)
    create?: CspOperationsFacilityCreateWithoutHandoffsInput;

    @Field(() => CspOperationsFacilityCreateOrConnectWithoutHandoffsInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateOrConnectWithoutHandoffsInput)
    connectOrCreate?: CspOperationsFacilityCreateOrConnectWithoutHandoffsInput;

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    connect?: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;
}

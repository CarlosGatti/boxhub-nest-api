import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityCreateWithoutHandoffsInput } from './csp-operations-facility-create-without-handoffs.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateOrConnectWithoutHandoffsInput } from './csp-operations-facility-create-or-connect-without-handoffs.input';
import { CspOperationsFacilityUpsertWithoutHandoffsInput } from './csp-operations-facility-upsert-without-handoffs.input';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';
import { CspOperationsFacilityUpdateToOneWithWhereWithoutHandoffsInput } from './csp-operations-facility-update-to-one-with-where-without-handoffs.input';

@InputType()
export class CspOperationsFacilityUpdateOneRequiredWithoutHandoffsNestedInput {

    @Field(() => CspOperationsFacilityCreateWithoutHandoffsInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateWithoutHandoffsInput)
    create?: CspOperationsFacilityCreateWithoutHandoffsInput;

    @Field(() => CspOperationsFacilityCreateOrConnectWithoutHandoffsInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateOrConnectWithoutHandoffsInput)
    connectOrCreate?: CspOperationsFacilityCreateOrConnectWithoutHandoffsInput;

    @Field(() => CspOperationsFacilityUpsertWithoutHandoffsInput, {nullable:true})
    @Type(() => CspOperationsFacilityUpsertWithoutHandoffsInput)
    upsert?: CspOperationsFacilityUpsertWithoutHandoffsInput;

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    connect?: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;

    @Field(() => CspOperationsFacilityUpdateToOneWithWhereWithoutHandoffsInput, {nullable:true})
    @Type(() => CspOperationsFacilityUpdateToOneWithWhereWithoutHandoffsInput)
    update?: CspOperationsFacilityUpdateToOneWithWhereWithoutHandoffsInput;
}

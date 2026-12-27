import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityUpdateWithoutHandoffsInput } from './csp-operations-facility-update-without-handoffs.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateWithoutHandoffsInput } from './csp-operations-facility-create-without-handoffs.input';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';

@InputType()
export class CspOperationsFacilityUpsertWithoutHandoffsInput {

    @Field(() => CspOperationsFacilityUpdateWithoutHandoffsInput, {nullable:false})
    @Type(() => CspOperationsFacilityUpdateWithoutHandoffsInput)
    update!: CspOperationsFacilityUpdateWithoutHandoffsInput;

    @Field(() => CspOperationsFacilityCreateWithoutHandoffsInput, {nullable:false})
    @Type(() => CspOperationsFacilityCreateWithoutHandoffsInput)
    create!: CspOperationsFacilityCreateWithoutHandoffsInput;

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    where?: CspOperationsFacilityWhereInput;
}

import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityUpdateWithoutPorterPositionsInput } from './csp-operations-facility-update-without-porter-positions.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateWithoutPorterPositionsInput } from './csp-operations-facility-create-without-porter-positions.input';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';

@InputType()
export class CspOperationsFacilityUpsertWithoutPorterPositionsInput {

    @Field(() => CspOperationsFacilityUpdateWithoutPorterPositionsInput, {nullable:false})
    @Type(() => CspOperationsFacilityUpdateWithoutPorterPositionsInput)
    update!: CspOperationsFacilityUpdateWithoutPorterPositionsInput;

    @Field(() => CspOperationsFacilityCreateWithoutPorterPositionsInput, {nullable:false})
    @Type(() => CspOperationsFacilityCreateWithoutPorterPositionsInput)
    create!: CspOperationsFacilityCreateWithoutPorterPositionsInput;

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    where?: CspOperationsFacilityWhereInput;
}

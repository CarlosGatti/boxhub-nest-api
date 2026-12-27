import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityUpdateWithoutHandoffsInput } from './csp-operations-facility-update-without-handoffs.input';

@InputType()
export class CspOperationsFacilityUpdateToOneWithWhereWithoutHandoffsInput {

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    where?: CspOperationsFacilityWhereInput;

    @Field(() => CspOperationsFacilityUpdateWithoutHandoffsInput, {nullable:false})
    @Type(() => CspOperationsFacilityUpdateWithoutHandoffsInput)
    data!: CspOperationsFacilityUpdateWithoutHandoffsInput;
}

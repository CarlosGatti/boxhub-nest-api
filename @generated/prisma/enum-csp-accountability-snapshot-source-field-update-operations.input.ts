import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAccountabilitySnapshotSource } from './csp-accountability-snapshot-source.enum';

@InputType()
export class EnumCspAccountabilitySnapshotSourceFieldUpdateOperationsInput {

    @Field(() => CspAccountabilitySnapshotSource, {nullable:true})
    set?: keyof typeof CspAccountabilitySnapshotSource;
}
